from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

tasks = []
next_id = 1

@app.get("/tasks")
def get_tasks():
    return jsonify(tasks)

@app.post("/tasks")
def add_task():
    global next_id
    task = {"id": next_id, "title": request.json["title"], "completed": False}
    tasks.append(task)
    next_id += 1
    return jsonify(task), 201

@app.put("/tasks/<int:task_id>")
def toggle_task(task_id):
    for task in tasks:
        if task["id"] == task_id:
            task["completed"] = not task["completed"]
            return jsonify(task)
    return jsonify({"error": "not found"}), 404

@app.delete("/tasks/<int:task_id>")
def delete_task(task_id):
    tasks[:] = [t for t in tasks if t["id"] != task_id]
    return "", 204

from flask import send_from_directory

@app.get("/")
@app.get("/<path:name>")
def frontend(name="index.html"):
    return send_from_directory("../frontend", name)
    
if __name__ == "__main__":
    app.run(port=5000)
