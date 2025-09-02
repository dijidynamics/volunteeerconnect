const generateEventId = () => {
  return `EVT-${Math.floor(100000 + Math.random() * 900000)}`;
};

module.exports = generateEventId;
