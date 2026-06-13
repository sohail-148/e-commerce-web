import React, { useState, useEffect } from 'react';
import CommonSection from '../components/ui/CommonSection';
import Helmet from '../components/helmet/Helmet';
import { Container, Row, Col } from 'reactstrap';
import '../styles/shop.css';
import ProductsList from '../components/ui/ProductsList';
import useGetData from '../custom-hooks/useGetData';

const Shop = () => {
  const { data: products, loading } = useGetData('products');
  const [productsData, setProductsData] = useState([]);

  useEffect(() => {
    setProductsData(products || []);
  }, [products]);

  const handleFilter = (e) => {
    const filterValue = e.target.value;
    if (filterValue === 'all') {
      setProductsData(products);
    } else {
      setProductsData(products.filter((item) => item.category === filterValue));
    }
  };

  // fixed: sort now actually works with an onChange handler
  const handleSort = (e) => {
    const sortValue = e.target.value;
    const sorted = [...productsData];
    if (sortValue === 'ascending') {
      sorted.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortValue === 'descending') {
      sorted.sort((a, b) => b.title.localeCompare(a.title));
    } else if (sortValue === 'price-low') {
      sorted.sort((a, b) => Number(a.price) - Number(b.price));
    } else if (sortValue === 'price-high') {
      sorted.sort((a, b) => Number(b.price) - Number(a.price));
    }
    setProductsData(sorted);
  };

  const handleSearch = (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const searched = products.filter(
      (item) =>
        item.title?.toLowerCase().includes(searchTerm) ||
        item.category?.toLowerCase().includes(searchTerm) ||
        item.shortDesc?.toLowerCase().includes(searchTerm)
    );
    setProductsData(searched);
  };

  return (
    <Helmet title="Shop">
      <CommonSection title="Products" />
      <section>
        <Container>
          <Row>
            <Col lg="3" md="3">
              <div className="filter_widget">
                <select onChange={handleFilter}>
                  <option>Filter by Category</option>
                  <option value="all">All</option>
                  <option value="sofa">Sofa</option>
                  <option value="mobile">Mobile</option>
                  <option value="wireless">Wireless</option>
                  <option value="chair">Chair</option>
                  <option value="watch">Watch</option>
                  <option value="ElectronicAppliances">Electronic Appliances</option>
                  <option value="toys">Toys</option>
                </select>
              </div>
            </Col>

            <Col lg="3" md="3">
              {/* fixed: added onChange handler — sort was non-functional before */}
              <div className="filter_widget">
                <select onChange={handleSort}>
                  <option value="">Sort By</option>
                  <option value="ascending">Name: A → Z</option>
                  <option value="descending">Name: Z → A</option>
                  <option value="price-low">Price: Low → High</option>
                  <option value="price-high">Price: High → Low</option>
                </select>
              </div>
            </Col>

            <Col lg="6" md="6">
              <div className="search_box">
                <input type="text" placeholder="Search..." onChange={handleSearch} />
                {/* fixed: className instead of class */}
                <span>
                  <i className="ri-search-line"></i>
                </span>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="pt-0">
        <Container>
          <Row>
            {loading ? (
              <h5 className="text-center fw-bold">Loading...</h5>
            ) : productsData.length === 0 ? (
              <h1 className="text-center">No Products Found!</h1>
            ) : (
              <ProductsList data={productsData} />
            )}
          </Row>
        </Container>
      </section>
    </Helmet>
  );
};

export default Shop;
