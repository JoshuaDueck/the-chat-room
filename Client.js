import React, { Component } from 'react';
import { w3cwebsocket } from 'websocket';

const client = new w3cwebsocket('ws://localhost:8080');

class App extends Component {
    componentWillMount() {
        client.onopen = () => {
            console.log('WebSocket Client Connected');
        };

        client.onmessage = (message) => {
            console.log(message.data);
        };
    }

    render() {
        return (
            <div>
                <h1>Hello World</h1>
                <button onClick={() => client.send('Hello Server')}>
                    Send Message
                </button>
            </div>
        );
    }
}

export default App;