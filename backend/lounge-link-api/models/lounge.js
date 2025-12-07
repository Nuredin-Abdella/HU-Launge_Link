module.exports = (sequelize, DataTypes) => {
  const Lounge = sequelize.define('Lounge', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
    },
    capacity: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    currentOccupancy: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
    amenities: {
      type: DataTypes.ARRAY(DataTypes.STRING),
      defaultValue: [],
    },
  });

  Lounge.associate = (models) => {
    Lounge.hasMany(models.Reservation, { foreignKey: 'loungeId' });
    Lounge.belongsToMany(models.User, {
      through: 'LoungeManagers',
      as: 'managers',
    });
  };

  return Lounge;
};
