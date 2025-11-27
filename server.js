import grpc from "@grpc/grpc-js";
import protoLoader from "@grpc/proto-loader";

const def = protoLoader.loadSync("geometry.proto");
const proto = grpc.loadPackageDefinition(def).geometry;

function Square(call, cb) {
  cb(null, { result: call.request.sisi ** 2 });
}

function Rectangle(call, cb) {
  const { panjang, lebar } = call.request;
  cb(null, { result: panjang * lebar });
}

function Triangle(call, cb) {
  const { alas, tinggi } = call.request;
  cb(null, { result: 0.5 * alas * tinggi });
}

function Circle(call, cb) {
  const { radius } = call.request;
  cb(null, { result: Math.PI * radius * radius });
}

const server = new grpc.Server();

server.addService(proto.GeometryCalculator.service, {
  Square,
  Rectangle,
  Triangle,
  Circle,
});

server.bindAsync(
  "0.0.0.0:50051",
  grpc.ServerCredentials.createInsecure(),
  () => {
    console.log("gRPC Geometry server running on port 50051");
    server.start();
  }
);
