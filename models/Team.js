// models/Team.js
module.exports = (sequelize, DataTypes) => {
  const Team = sequelize.define('Team', {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    coach: {
      type: DataTypes.STRING,
       allowNull: false,
    },
  });

  Team.associate = (models) => {
    Team.hasMany(models.Player, { foreignKey: 'teamId' });
    Team.hasMany(models.Match, { as: 'HomeMatches', foreignKey: 'homeTeamId' });
    Team.hasMany(models.Match, { as: 'AwayMatches', foreignKey: 'awayTeamId' });
  };

  return Team;
};
