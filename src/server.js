const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');

// Load the proto file
const packageDefinition = protoLoader.loadSync('user.proto', {
  keepCase: true,     // This ensures user_id stays user_id
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true
});
const userProto = grpc.loadPackageDefinition(packageDefinition).userservice;

const server = new grpc.Server();

// Implement the GetUserInfo function defined in the proto
server.addService(userProto.User.service, {
  getUserInfo: (call, callback) => {
    console.log(`Received request for ID: ${call.request.user_id}`);
    callback(null, { name: "use_name", email: "email@..." });
  }
});

server.bindAsync('0.0.0.0:50051', grpc.ServerCredentials.createInsecure(), () => {
  console.log("gRPC Server running on port 50051");
});