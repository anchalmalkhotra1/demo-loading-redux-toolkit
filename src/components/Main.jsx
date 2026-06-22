import React, {useEffect} from 'react'
import {useDispatch, useSelector} from 'react-redux'
import getProducts from "./Thunk"

const Main = () => {

    const dispatch = useDispatch();
    const {data, loading} = useSelector((state) => state.products);

    useEffect(() => {
        dispatch(getProducts())
    }, [dispatch]);
  return (
    <div className="p-6">
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="grid grid-cols-4 gap-4 mx-auto">
          {data.map((item) => (
            <div key={item.id} className="border p-4 rounded shadow text-center">
              <img src={item.thumbnail} alt={item.title} className="w-32 h-32 object-cover mb-3 mx-auto rounded" />
              <h3 className="text-lg font-bold text-center">{item.title}</h3>
              <p className="font-semibold text-center">${item.price}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Main