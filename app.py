from flask import Flask, render_template, request, jsonify
import pandas as pd

app = Flask(__name__)

def convert_google_sheet_url(url):
    if "/edit" in url:
        return url.split("/edit")[0] + "/export?format=csv"
    return url

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/execute", methods=["POST"])
def execute():
    req = request.get_json()
    sheet_url = req["url"]
    column_type = req["columnType"]

    try:
        csv_url = convert_google_sheet_url(sheet_url)
        df = pd.read_csv(csv_url, dtype=str).fillna("")

        if column_type not in df.columns:
            return jsonify({"result": f"Column [{column_type}] not found."})

        values = df[column_type].tolist()
        result = []
        thao_index = 1

        for item in values:
            item = str(item).strip()
            if item == "":
                result.append(f"THAO{thao_index}")
                thao_index += 1
            else:
                for x in item.split(","):
                    x = x.strip()
                    if x:
                        result.append(x)

        return jsonify({"result": "\n".join(result)})
    except Exception as ex:
        return jsonify({"result": str(ex)})



@app.route("/execute1", methods=["POST"])
def execute1():

    req = request.get_json()
    ##print(req)
    sheet_url = req["url"]
    column_type = req["columnType"]
    cntrLst = req["cntrLst"]
    if cntrLst is None: cntrLst = []
    

    try:
        csv_url = convert_google_sheet_url(sheet_url)
        df = pd.read_csv(csv_url, dtype=str).fillna("")

        if column_type not in df.columns:
            return jsonify({
                "exist": "",
                "not_exist": f"Column [{column_type}] not found."
            })

        # Lấy danh sách container từ Google Sheet
        sheet_list = []
        for item in df[column_type].tolist():
            item = str(item).strip()
            if item == "":
                continue

            for value in item.split(","):
                value = value.strip()
                if value:
                    sheet_list.append(value)
        
        exist_list = []
        not_exist_list = []

        sheet_set = set(sheet_list)

        for container in cntrLst:
            if container in sheet_set:
                exist_list.append(container)
            else:
                not_exist_list.append(container)

        return jsonify({
            "exist": "\n".join(exist_list),
            "not_exist": "\n".join(not_exist_list)
        })

    except Exception as ex:
        return jsonify({
            "exist": "",
            "not_exist": str(ex)
        })
    
@app.route("/email-duplicate")
def email_duplicate():
    return render_template("email_duplicate.html")


@app.route("/check_duplicate_email", methods=["POST"])
def check_duplicate_email():

    req = request.get_json()

    raw_text = req["emailText"]
    if raw_text is None: raw_text = []

    email_list = []
    unique_emails = []
    email_set = set()

    for text in raw_text:
        text = text.strip()
        if not text:
            continue

        emails = text.split(";")

        for email in emails:

            email = email.strip().lower()

            if not email:
                continue

            email_list.append(email)
            if email not in email_set:
                email_set.add(email)
                unique_emails.append(email)

    return jsonify({
        "result": "\n".join(unique_emails),
        "input_total": len(email_list),
        "result_total": len(unique_emails)
    })

if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=5000,
        debug=True
    )