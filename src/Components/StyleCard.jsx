const cardStyle = {
  border: '1px solid #35d457',
  padding: '15px',
  margin: '10px',
  borderRadius: '10px'
};

const titleStyle = {
  color: '#1a73e8',
  textAlign: 'center'
};

const subtitleStyle = {
  color: '#333'
};

const paragraphStyle = {
  color: '#555',
  lineHeight: '1.5'
};

function StyleCard(props) {
  return (
    <div style={cardStyle}>
      <h1 style={titleStyle}>{props.title}</h1>
      <h2 style={subtitleStyle}>{props.subtitle}</h2>
      <p style={paragraphStyle}>{props.description}</p>
    </div>
  );
}

export default StyleCard;