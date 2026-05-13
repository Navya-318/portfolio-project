from flask import Flask, request, jsonify
from flask_cors import CORS
import mysql.connector

app = Flask(__name__)
CORS(app)

db = mysql.connector.connect(
    host="localhost",
    user="root",
    password="root",
    database="portfolio"
)

cursor = db.cursor()

@app.route('/contact', methods=['POST'])
def contact():

    data = request.json

    name = data['name']
    email = data['email']
    message = data['message']

    query = """
    INSERT INTO contacts(name,email,message)
    VALUES(%s,%s,%s)
    """

    values = (name,email,message)

    cursor.execute(query, values)

    db.commit()

    return jsonify({
        "message":"Data Stored Successfully"
    })

if __name__ == '__main__':
    app.run(debug=True)