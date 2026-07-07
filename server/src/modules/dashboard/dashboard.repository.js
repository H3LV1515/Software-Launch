import prisma from "../../database/prisma.js";

function formatDate(date) {
  return date.toISOString().slice(0, 10);
}

class DashboardRepository {
  async getDashboard() {
    const now = new Date();
    const today = new Date(now);
    today.setHours(0, 0, 0, 0);
    const sevenDaysAgo = new Date(today);
    sevenDaysAgo.setDate(today.getDate() - 6);
    const last24Hours = new Date(now.getTime() - 24 * 60 * 60 * 1000);

    const [
      softwaresCount,
      usersCount,
      categoriesCount,
      messagesCount,
      viewsSum,
      downloadsSum,
      topSoftwares,
      latestSoftwares,
      recentSoftwares,
      recentMessages,
      statusGroups,
      categoryGroups,
    ] = await Promise.all([
      prisma.software.count(),
      prisma.user.count(),
      prisma.category.count(),
      prisma.massage.count(),
      prisma.software.aggregate({ _sum: { views: true } }),
      prisma.software.aggregate({ _sum: { downloads: true } }),
      prisma.software.findMany({
        orderBy: { downloads: "desc" },
        take: 5,
        select: {
          id: true,
          title: true,
          slug: true,
          downloads: true,
          views: true,
          featured: true,
          status: true,
        },
      }),
      prisma.software.findMany({
        orderBy: { createdAt: "desc" },
        take: 5,
        select: {
          id: true,
          title: true,
          slug: true,
          shortDescription: true,
          featured: true,
          status: true,
          createdAt: true,
          author: {
            select: { id: true, name: true },
          },
        },
      }),
      prisma.software.findMany({
        where: { createdAt: { gte: last24Hours } },
        orderBy: { createdAt: "desc" },
        take: 5,
        select: {
          id: true,
          title: true,
          createdAt: true,
          author: { select: { id: true, name: true } },
        },
      }),
      prisma.massage.findMany({
        where: { createdAt: { gte: last24Hours } },
        orderBy: { createdAt: "desc" },
        take: 5,
        select: {
          id: true,
          name: true,
          subject: true,
          createdAt: true,
        },
      }),
      prisma.software.groupBy({
        by: ["status"],
        _count: { status: true },
      }),
      prisma.software.groupBy({
        by: ["categoryId"],
        _count: { categoryId: true },
      }),
    ]);

    const categoryIds = categoryGroups.map((group) => group.categoryId);
    const categories = await prisma.category.findMany({
      where: { id: { in: categoryIds } },
      select: { id: true, name: true },
    });
    const categoryMap = new Map(categories.map((category) => [category.id, category.name]));

    const recentActivity = [
      ...recentSoftwares.map((software) => ({
        type: "software",
        action: "created",
        title: software.title,
        reference: `/software/${software.id}`,
        user: software.author?.name || null,
        createdAt: software.createdAt,
      })),
      ...recentMessages.map((message) => ({
        type: "message",
        action: "received",
        title: message.subject,
        reference: `/messages/${message.id}`,
        user: message.name,
        createdAt: message.createdAt,
      })),
    ]
      .sort((a, b) => b.createdAt - a.createdAt)
      .slice(0, 10);

    const softwaresByDayRows = await prisma.software.findMany({
      where: { createdAt: { gte: sevenDaysAgo } },
      select: { createdAt: true },
    });
    const softwaresByDay = [];
    for (let i = 0; i < 7; i += 1) {
      const date = new Date(sevenDaysAgo);
      date.setDate(sevenDaysAgo.getDate() + i);
      softwaresByDay.push({ date: formatDate(date), count: 0 });
    }
    softwaresByDayRows.forEach((software) => {
      const date = formatDate(software.createdAt);
      const row = softwaresByDay.find((item) => item.date === date);
      if (row) row.count += 1;
    });

    return {
      totals: {
        softwares: softwaresCount,
        users: usersCount,
        categories: categoriesCount,
        messages: messagesCount,
        views: viewsSum._sum.views || 0,
        downloads: downloadsSum._sum.downloads || 0,
      },
      realtime: {
        newSoftwaresLast24h: await prisma.software.count({ where: { createdAt: { gte: last24Hours } } }),
        newUsersLast24h: await prisma.user.count({ where: { createdAt: { gte: last24Hours } } }),
        newMessagesLast24h: await prisma.massage.count({ where: { createdAt: { gte: last24Hours } } }),
      },
      charts: {
        softwaresByDay,
        downloadsTopSoftwares: topSoftwares.map((software) => ({
          id: software.id,
          title: software.title,
          downloads: software.downloads,
        })),
      },
      statistics: {
        softwaresByStatus: statusGroups.map((group) => ({
          status: group.status,
          count: group._count.status,
        })),
        softwaresByCategory: categoryGroups.map((group) => ({
          category: categoryMap.get(group.categoryId) || "Unknown",
          count: group._count.categoryId,
        })),
      },
      topDownloads: topSoftwares,
      latestSoftwares,
      recentActivity,
    };
  }
}

export default new DashboardRepository();
