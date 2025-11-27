import grpc from "@grpc/grpc-js";
import protoLoader from "@grpc/proto-loader";
import readline from "readline";

// Load proto
const def = protoLoader.loadSync("geometry.proto");
const proto = grpc.loadPackageDefinition(def).geometry;

// Membuat client
const client = new proto.GeometryCalculator(
  "localhost:50051",
  grpc.credentials.createInsecure()
);

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log(`
=== CLIENT GEOMETRI ===
1. Square
2. Rectangle
3. Triangle
4. Circle
`);

rl.question("Pilih shape (1-4): ", (choice) => {
  switch (choice) {
    case "1":
      rl.question("Masukkan sisi: ", (sisi) => {
        client.Square({ sisi: parseFloat(sisi) }, (err, res) => {
          console.log("Luas Square =", res.result);
          rl.close();
        });
      });
      break;

    case "2":
      rl.question("Panjang: ", (p) => {
        rl.question("Lebar: ", (l) => {
          client.Rectangle(
            { panjang: parseFloat(p), lebar: parseFloat(l) },
            (err, res) => {
              console.log("Luas Rectangle =", res.result);
              rl.close();
            }
          );
        });
      });
      break;

    case "3":
      rl.question("Alas: ", (a) => {
        rl.question("Tinggi: ", (t) => {
          client.Triangle(
            { alas: parseFloat(a), tinggi: parseFloat(t) },
            (err, res) => {
              console.log("Luas Triangle =", res.result);
              rl.close();
            }
          );
        });
      });
      break;

    case "4":
      rl.question("Radius: ", (r) => {
        client.Circle({ radius: parseFloat(r) }, (err, res) => {
          console.log("Luas Circle =", res.result);
          rl.close();
        });
      });
      break;

    default:
      console.log("Pilihan tidak valid.");
      rl.close();
  }
});
