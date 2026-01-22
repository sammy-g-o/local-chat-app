from flask import Flask
from flask_socketio import SocketIO, emit

app = Flask(__name__)
socketio = SocketIO(app=app, cors_allowed_origins="*") #creates a socketio serverand attaches to the flask app and allows receiving requests from any origin domain


@socketio.on("chat_message") #listens for any request with the string chat_message then runs the below function
def handle_my_custom_event(data):
    print(f"Received message: {data}")
    emit('spit_back', data, broadcast=True) #sends the received data to all connected devices and labels it spit back

if __name__ == '__main__':
    # '0.0.0.0' means "listen to any device on my Wi-Fi"
    socketio.run(app, host='0.0.0.0', port=5000, debug=True)