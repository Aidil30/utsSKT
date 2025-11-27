import { workerData, parentPort } from "worker_threads";
import grpc from "@grpc/grpc-js";
import protoLoader from "@grpc/proto-loader";

const def = protoLoader.loadSync("geometry.proto");
const proto = grpc.loadPackageDefinition(def).geometry;

const client = new proto.GeometryCalculator(
  "localhost:50051",
  grpc.credentials.createInsecure()
);

client.Rectangle(workerData, (err, res) => {
  parentPort.postMessage(
    err ? { error: err.message } : { shape: "rectangle", ...res }
  );
});
