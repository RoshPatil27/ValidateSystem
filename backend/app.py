from flask import Flask, request, jsonify, send_file
from flask_cors import CORS
from Controllers import UserController, Generator

app = Flask(__name__)
CORS(app)


@app.route("/register", methods=["POST"])
def register():
    data = request.json
    return jsonify(UserController.register(data))


@app.route("/generate-password")
def gen_password():
    pwd = Generator.password()
    return jsonify({"password": pwd})


@app.route("/generate-qr", methods=["POST"])
def gen_qr():
    data = request.json["data"]
    file = Generator.qr(data)
    return send_file(file, mimetype="image/png")


if __name__ == "__main__":
    app.run(debug=True)
