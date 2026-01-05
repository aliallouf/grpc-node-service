# gRPC User Service (Node.js)

A high-performance microservice implementation using **gRPC** and **Node.js**. This project demonstrates a "Contract-First" approach to building APIs where the data structure is defined in a Protocol Buffer file.

## 🚀 Why gRPC & Node.js?
- **Speed:** gRPC uses HTTP/2 and binary serialization, making it significantly faster than traditional REST/JSON.
- **Strict Typing:** The `.proto` file ensures that the client and server always agree on the data format.
- **Node.js Efficiency:** Node's non-blocking I/O is ideal for handling the asynchronous nature of gRPC streams and high-concurrency requests.

## 🛠 Project Structure
- `/protos`: Contains the service definition (`user.proto`).
- `/src`: Contains the server and client implementation logic.

## 📦 Setup & Installation

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/your-username/grpc-user-service.git](https://github.com/your-username/grpc-user-service.git)
   cd grpc-user-service