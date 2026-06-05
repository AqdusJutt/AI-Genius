export const freeModel = (req, res, next) => {
  try {
    // req.user has { id, email, role } from protect middleware
    res.status(200).json({
      model: 'free-gpt-mini',
      result: `Hello from the Free AI Model! Your role: ${req.user.role}`,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    next(error);
  }
};

export const premiumModel = (req, res, next) => {
  try {
    res.status(200).json({
      model: 'ai-genius-pro',
      result: `Premium response generated. Advanced content for ${req.user.email}`,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    next(error);
  }
};

export const purgeCache = (req, res, next) => {
  try {
    res.status(200).json({
      message: 'AI model cache purged successfully',
      purgedBy: req.user.email,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    next(error);
  }
};
