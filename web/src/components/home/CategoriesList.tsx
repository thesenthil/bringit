import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const CategoriesList = () => {
  const [categories, setCategories] = useState<any[]>([]);

  useEffect(() => {
    fetch('http://localhost:8082/api/category/get')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.data) {
          setCategories(data.data);
        }
      })
      .catch(console.error);
  }, []);

  return (
    <section className="my-4">
      <h3 className="font-semibold text-2xl my-6 mx-4">Explore By Category</h3>
      <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-10 my-2 gap-4 mx-4">
        {categories.map((c) => (
          <Link to={`/category/${c._id}`} key={c._id} className="h-48 cursor-pointer hover:shadow-lg transition rounded-lg border border-gray-100 overflow-hidden flex flex-col items-center justify-center bg-green-50/30">
            <img
              src={c.image}
              className="mx-auto h-[120px] w-full object-cover"
              alt={c.name}
            />
            <span className="font-medium text-center text-sm mt-2 px-1">{c.name}</span>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default CategoriesList;
