const fs = require("fs");
const { getDepots, getVehicles } = require("./api");
const knapsack = require("./scheduler");
const logger = require("../utils/logger");

async function main() {
  try {
    logger(
      "backend",
      "info",
      "vehicle_scheduler",
      "Fetching depots and vehicles"
    );

    const depotsData = await getDepots();
    const vehiclesData = await getVehicles();

    let result = "";

    const depots = depotsData.depots || [];
    const vehicles = vehiclesData.vehicles || [];

    depots.forEach((depot) => {
      const capacity = depot.MechanicHours;

      const output = knapsack(
        vehicles,
        capacity
      );

      result += `Depot ID: ${depot.ID}\n`;
      result += `Capacity: ${capacity}\n`;
      result += `Maximum Impact: ${output.maxImpact}\n\n`;

      output.selectedTasks.forEach(
        (task) => {
          result += `TaskID: ${task.TaskID}\n`;
          result += `Duration: ${task.Duration}\n`;
          result += `Impact: ${task.Impact}\n\n`;
        }
      );

      result +=
        "----------------------------------\n";
    });

    fs.writeFileSync(
      "./vehicle_scheduler/output.txt",
      result
    );

    logger(
      "backend",
      "info",
      "vehicle_scheduler",
      "Output generated successfully"
    );

    console.log(result);
  } catch (error) {
    logger(
      "backend",
      "error",
      "vehicle_scheduler",
      error.message
    );

    console.log(error.message);
  }
}

main();