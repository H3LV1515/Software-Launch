import DashboardService from "./dashboard.service.js";

class DashboardController {
  async index(req, res, next) {
    try {
      const data = await DashboardService.getDashboard();
      return res.status(200).json({
        success: true,
        data,
      });
    } catch (error) {
      return next(error);
    }
  }
}

export default new DashboardController();
