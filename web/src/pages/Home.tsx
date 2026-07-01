import { useEffect, useState } from 'react';
import {
  HeroArea,
  CategoriesList,
  DiscountOffers,
  FeaturedPromo,
  HighlightedPromo,
  ProductsRow,
} from '../components/home';
import Misc from '../lib/data/layout.json';

const Home = () => {
  const [dbProducts, setDbProducts] = useState<any[]>([]);

  useEffect(() => {
    fetch('http://localhost:8082/api/product')
      .then(res => res.json())
      .then(data => {
        // Transform backend format to match mock data structure
        if (data && data.data) {
          const transformed = [{
            data: { title: 'Fresh From Our Backend', show_header: true },
            objects: [
              {
                data: {
                  products: data.data.map((p: any) => [{
                    name: p.name,
                    image_url: p.image[0] || 'https://via.placeholder.com/150',
                    price: p.price,
                    mrp: p.price + (p.discount || 0),
                    unit: p.unit,
                    product_id: p._id,
                    inventory: p.stock
                  }])
                }
              }
            ]
          }];
          setDbProducts(transformed);
        }
      })
      .catch(err => console.error(err));
  }, []);

  const mockProductItems: any[] = Misc.filter((item) => item.type === 77).map(
    (el) => ({
      data: el.data,
      objects: el.objects,
    })
  );

  return (
    <div className="_container">
      <HeroArea />
      <FeaturedPromo />
      <CategoriesList />
      <DiscountOffers />
      <HighlightedPromo />
      {dbProducts.map((products, i) => (
        <ProductsRow key={`db-${i}`} {...products} />
      ))}
      {mockProductItems.map((products, i) => (
        <ProductsRow key={`mock-${i}`} {...products} />
      ))}
    </div>
  );
};

export default Home;
