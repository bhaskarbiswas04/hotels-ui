import useFetch from "../useFetch"

const Hotels = ()=>{
    const { data, loading, error } = useFetch(
      "https://hotels-backend-rosy.vercel.app/hotels"
    );

    console.log(data);
    

    return (
      <div>
        <h2>All Hotels</h2>
        <ul>
          {data
            ? data.map((hotel) => <li>{hotel.name}</li>)
            : loading && <p>Loading Hotels...</p>}
        </ul>
      </div>
    );
}

export default Hotels;