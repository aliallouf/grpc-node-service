const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');

const packageDefinition = protoLoader.loadSync('user.proto', {
  keepCase: true,     // This ensures user_id stays user_id
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true
});
const userProto = grpc.loadPackageDefinition(packageDefinition).userservice;

// Connect to the server
const client = new userProto.User('localhost:50051', grpc.credentials.createInsecure());

client.getUserInfo({ user_id: '711' }, (err, response) => {
  if (!err) {
    console.log('Response from gRPC:', response);
  } else {
    console.error(err);
  }
});