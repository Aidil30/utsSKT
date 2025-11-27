import { workerData, parentPort } from "worker_threads";
import grpc from "@grpc/grpc-js";
import protoLoader from "@grpc/proto-loader";

const pkgDef = protoLoader.loadSync("geometry.proto");
const proto = grpc.loadPackageDefinition(pkgDef).geometry;

const client = new proto.GeometryCalculator(
  "localhost:50051",
  grpc.credentials.createInsecure()
);

client.Square(workerData, (err, res) => {
  if (err) parentPort.postMessage({ error: err.message });
  else parentPort.postMessage({ shape: "square", ...res });
});
