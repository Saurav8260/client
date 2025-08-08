const { Store, Rating } = require('../models');

exports.getAllStores = async (req, res) => {
  try {
    const stores = await Store.findAll({
      include: [
        {
          model: Rating,
          attributes: ['rating'],
          where: { userId: req.user.id },
          required: false,
        },
      ],
    });

    const data = stores.map(store => {
      const ratings = store.Ratings || [];
      const userRating = ratings.length ? ratings[0].rating : null;
      const avgRating = store.avgRating;

      return {
        id: store.id,
        name: store.name,
        address: store.address,
        avgRating,
        userRating,
      };
    });

    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.rateStore = async (req, res) => {
  try {
    const { id } = req.params;
    const { rating } = req.body;

    if (rating < 1 || rating > 5)
      return res.status(400).json({ message: 'Invalid rating value' });

    const [record, created] = await Rating.upsert({
      userId: req.user.id,
      storeId: id,
      rating,
    }, { returning: true });

    res.json({ message: 'Rating submitted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
