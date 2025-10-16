// models/Match.js
module.exports = (sequelize, DataTypes) => {
  const Match = sequelize.define('Match', {
    date: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    location: {
      type: DataTypes.STRING,
       allowNull: false,
    },
    scoreHome: {
      type: DataTypes.STRING,
       allowNull: false,
    },
    scoreAway: {
      type: DataTypes.STRING,
       allowNull: false,
    },
  });

  Match.associate = (models) => {
    Match.belongsTo(models.Team, { as: 'HomeTeam', foreignKey: 'homeTeamId' });
    Match.belongsTo(models.Team, { as: 'AwayTeam', foreignKey: 'awayTeamId' });
  };

  return Match;
};
