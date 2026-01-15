interface PokemonDetailsProps {
  data: any;
  onBack: () => void;
}

const PokemonDetails = ({ data, onBack }: PokemonDetailsProps) => {
  return (
    <>
      <button
        onClick={onBack}
        style={{
          padding: '10px 20px',
          marginBottom: '20px',
          cursor: 'pointer',
          backgroundColor: '#e7dbdb',
          border: '1px solid #ddd',
          borderRadius: '5px'
        }}
      >
        ← Back to List
      </button>
      {data.isFetching && <div>Loading details...</div>}
      {data.data && (
        <div style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
          <h2 style={{ textTransform: 'capitalize' }}>{data.data.name}</h2>
          <img
            src={data.data.sprites?.front_default}
            alt={data.data.name}
            style={{ width: '150px', height: '150px' }}
          />
          <p><strong>Height:</strong> {data.data.height}</p>
          <p><strong>Weight:</strong> {data.data.weight}</p>
          <p><strong>Base Experience:</strong> {data.data.base_experience}</p>
        </div>
      )}
    </>
  )
}

export default PokemonDetails