const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

exports.saveProgress = async (req, res) => {
  try {
    const { algorithmId, category, timeSpentSeconds, score } = req.body;

    let progress = await prisma.progress.findUnique({
      where: {
        userId_algorithmId: {
          userId: req.user.id,
          algorithmId
        }
      }
    });

    if (progress) {
      // Update existing progress
      progress = await prisma.progress.update({
        where: { id: progress.id },
        data: {
          timeSpentSeconds: progress.timeSpentSeconds + (timeSpentSeconds || 0),
          score: Math.max(progress.score, score || 0),
          completedAt: new Date()
        }
      });
    } else {
      // Create new progress
      progress = await prisma.progress.create({
        data: {
          userId: req.user.id,
          algorithmId,
          category,
          timeSpentSeconds: timeSpentSeconds || 0,
          score: score || 100
        }
      });
    }

    res.status(200).json({ success: true, data: progress });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getProgress = async (req, res) => {
  try {
    const progress = await prisma.progress.findMany({
      where: { userId: req.user.id },
      orderBy: { completedAt: 'desc' }
    });
    res.status(200).json({ success: true, count: progress.length, data: progress });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
