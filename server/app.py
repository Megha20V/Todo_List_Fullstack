from flask import Flask,jsonify,request
from flask_sqlalchemy import SQLAlchemy
from flask_jwt_extended import (JWTManager,create_access_token,create_refresh_token,jwt_required,get_jwt_identity,get_jwt)
import bcrypt
import datetime
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

app.config['SECRET_KEY'] = 'super-secret-key'  # Replace in production!
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///todo.db'
app.config['JWT_SECRET_KEY'] = 'jwt-secret-key'  # Separate key for JWT
app.config['JWT_ACCESS_TOKEN_EXPIRES'] = datetime.timedelta(minutes=15)
app.config['JWT_REFRESH_TOKEN_EXPIRES'] = datetime.timedelta(days=30)

db = SQLAlchemy(app)
jwt = JWTManager(app)

class User(db.Model):
    __tablename__ = 'User'

    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String, unique=True, nullable=False)
    password = db.Column(db.String, nullable=False)

    tasks = db.relationship('Task', backref='user', cascade='all, delete-orphan')

class Task(db.Model):
    __tablename__ = 'Task'

    id = db.Column(db.Integer, primary_key=True)
    description = db.Column(db.String, nullable=False)
    user_id = db.Column(db.Integer, db.ForeignKey('User.id'), nullable=False)


with app.app_context():
        db.create_all() 

@app.route('/register',methods=['POST'])
def register():
    if User.query.count() >= 10:
        return jsonify({'error': 'User limit reached (max 10 users allowed)'}), 403
    data=request.get_json()
    name=data.get('name')
    password=data.get('password')

    if not name or not password:
        return jsonify({'error': 'Username and password required'}), 400
    if User.query.filter_by(name=name).first():
        return jsonify({'error':'User already exists'}),400
    
    hashed_pw=bcrypt.hashpw(password.encode(),bcrypt.gensalt()).decode()
    user=User(name=name,password=hashed_pw)
    db.session.add(user)
    db.session.commit()

    return jsonify({'message':'Registered successfully'}),201

@app.route('/login',methods=['POST'])
def login():
    data=request.json
    name=data.get('name')
    password=data.get('password')
    user=User.query.filter_by(name=name).first()
    if not user or not bcrypt.checkpw(password.encode(),user.password.encode()):
        return jsonify({'error':'Invalid credentials'}),401
    access_token=create_access_token(identity=str(user.id))
    refresh_token=create_refresh_token(identity=str(user.id))
    return jsonify(access_token=access_token,refresh_token=refresh_token),200

@app.route('/me', methods=['GET'])
@jwt_required()
def get_user_info():
    identity = get_jwt_identity()

    user = User.query.get(identity)
    if not user:
        return jsonify({'error': 'User not found'}), 404

    return jsonify({'id': user.id,'name':user.name}), 200

@app.route('/add',methods=['POST'])
@jwt_required()
def add_task():
    user_id=get_jwt_identity()
    task_count = Task.query.filter_by(user_id=int(user_id)).count()
    if task_count >= 10:
        return jsonify({'error': 'Task limit reached (max 10 tasks per user allowed)'}), 403

    data=request.get_json()
    description=data.get('description')
    if not description:
        return jsonify({'error':'Task description is required'}),400
    
    task=Task(description=description,user_id=int(user_id))
    db.session.add(task)
    db.session.commit()
    return jsonify({'message': 'Task added successfully'}), 201

@app.route('/tasks',methods=['GET'])
@jwt_required()
def get_tasks():
    user_id=get_jwt_identity()
    tasks=Task.query.filter_by(user_id=int(user_id)).all()
    tasks_list=[{'id':t.id,'description':t.description} for t in tasks]
    return jsonify(tasks=tasks_list),200

@app.route('/delete/<int:task_id>', methods=['DELETE'])
@jwt_required()
def delete_task(task_id):
    user_id = get_jwt_identity()

    task = Task.query.filter_by(id=task_id, user_id=int(user_id)).first()
    if not task:
        return jsonify({'error': 'Task not found or unauthorized'}), 404

    db.session.delete(task)
    db.session.commit()

    return jsonify({'message': 'Task deleted successfully'}), 200
@app.route('/update/<int:task_id>', methods=['PUT'])
@jwt_required()
def update_task(task_id):
    user_id = get_jwt_identity()
    data = request.get_json()
    new_description = data.get('description')

    if not new_description:
        return jsonify({'error': 'Description is required'}), 400

    task = Task.query.filter_by(id=task_id, user_id=int(user_id)).first()

    if not task:
        return jsonify({'error': 'Task not found or unauthorized'}), 404

    task.description = new_description
    db.session.commit()

    return jsonify({'message': 'Task updated successfully'}), 200

@app.route('/admin', methods=['POST'])
def admin():
    data = request.json
    name = data.get('name')
    password = data.get('password')

    # ✅ Manually check for admin
    if name == 'admin' and password == '1234':
        access_token = create_access_token(identity='admin')
        refresh_token = create_refresh_token(identity='admin')
        return jsonify(access_token=access_token, refresh_token=refresh_token), 200

    return jsonify({'error': 'Invalid credentials'}), 401

@app.route('/admin_dash',methods=['GET'])
@jwt_required()
def users_details():
    identity=get_jwt_identity()
    users = User.query.all()
    users_list = [{'id': u.id, 'name': u.name} for u in users if u.name != 'admin']
    return jsonify(users=users_list), 200

@app.route('/delete_user/<int:user_id>', methods=['DELETE'])
@jwt_required()
def delete_user(user_id):
    identity = get_jwt_identity()
    user = User.query.get(user_id)
    if not user:
        return jsonify({'error': 'User not found'}), 404

    db.session.delete(user)
    db.session.commit()
    return jsonify({'message': f'User {user.name} deleted successfully'}), 200



if __name__ == '__main__':
    app.run(debug=True)