import DashboardRepository from "./dashboard.repository.js";

class DashboardService {
  async getDashboard() {
    return await DashboardRepository.getDashboard();
  }
}

export default new DashboardService();
