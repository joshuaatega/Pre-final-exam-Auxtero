// models/Player.js
module.exports = (sequelize, DataTypes) => {
  const Player = sequelize.define('Player', {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    
    },
    position: {
      type: DataTypes.STRING,
       allowNull: false,
    },
    number: {
      type: DataTypes.INTEGER,
       allowNull: false,
    },
  });

  Player.associate = (models) => {
    Player.belongsTo(models.Team, { foreignKey: 'teamId' });
  };

  return Player;
};
