const fs = require("fs");
const { getDepots, getVehicles } = require("./api");
const knapsack = require("./scheduler");

async function main() {
  try {
    const depotsData = await getDepots();
    const vehiclesData = await getVehicles();

    let result = "";

    const depots = depotsData.depots || [];
    const vehicles = vehiclesData.vehicles || [];

    depots.forEach((depot) => {
      const capacity = depot.MechanicHours;

      const output = knapsack(vehicles, capacity);

      result += `Depot ID: ${depot.ID}\n`;
      result += `Capacity: ${capacity}\n`;
      result += `Maximum Impact: ${output.maxImpact}\n\n`;

      result += `Selected Tasks:\n`;

      output.selectedTasks.forEach((task) => {
        result += `TaskID: ${task.TaskID}\n`;
        result += `Duration: ${task.Duration}\n`;
        result += `Impact: ${task.Impact}\n\n`;
      });

      result += `----------------------------------\n`;
    });

    fs.writeFileSync("./vehicle_scheduler/output.txt", result);

    console.log("Output generated successfully.");
  } catch (error) {
    console.error(error.message);
  }
}

main();