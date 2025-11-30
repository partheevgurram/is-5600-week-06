// src/components/CardList.jsx
import React, { useState, useEffect } from 'react';
import Card from './Card';
import Button from './Button';
import Search from './Search';

// How many products per page
const limit = 10;

const CardList = ({ data }) => {
  // Where we’re currently “starting” in the list
  const [offset, setOffset] = useState(0);

  // Current page of products
  const [products, setProducts] = useState(() => data.slice(0, limit));

  // Current search term for tag filtering
  const [searchTerm, setSearchTerm] = useState('');

  // Total number of products after filtering
  const [total, setTotal] = useState(data.length);

  // Called when user types in the Search component
  const filterTags = (term) => {
    const value = term.toLowerCase();
    setSearchTerm(value);

    // Whenever search changes, go back to first page
    setOffset(0);
  };

  // Single pagination handler for both Previous and Next
  const handlePageChange = (direction) => {
    setOffset((prevOffset) => {
      const delta = direction === 'next' ? limit : -limit;
      let nextOffset = prevOffset + delta;

      // Do not scroll before 0
      if (nextOffset < 0) {
        nextOffset = 0;
      }

      // If moving forward past end, keep previous offset
      if (nextOffset >= total) {
        return prevOffset;
      }

      return nextOffset;
    });
  };

  // Recompute current page whenever data / offset / searchTerm changes
  useEffect(() => {
    // 1. Filter by tags
    const filtered = data.filter((product) => {
      // No search → include everything
      if (!searchTerm) return true;

      // If product has no tags, skip it
      if (!product.tags || !Array.isArray(product.tags)) return false;

      // Check if ANY tag includes the search term
      return product.tags.some((tag) =>
        String(tag).toLowerCase().includes(searchTerm)
      );
    });

    // Update total count for pagination / disabling buttons
    setTotal(filtered.length);

    // 2. Slice for pagination
    const paged = filtered.slice(offset, offset + limit);
    setProducts(paged);
  }, [data, offset, searchTerm]);

  // Disable logic for buttons
  const isPreviousDisabled = offset === 0;
  const isNextDisabled = offset + limit >= total;

  return (
    <div className="cf pa2">
      {/* Search bar above the cards */}
      <div className="mt2 mb3">
        <Search handleSearch={filterTags} />
      </div>

      {/* Cards */}
      <div className="mt2 mb2">
        {products.map((product) => (
          <Card key={product.id} {...product} />
        ))}

        {products.length === 0 && (
          <p className="tc gray i mt4">
            No products found for this tag search.
          </p>
        )}
      </div>

      {/* Pagination buttons */}
      <div className="flex items-center justify-center pa4">
        <Button
          text="Previous"
          handleClick={() => handlePageChange('prev')}
          disabled={isPreviousDisabled}
        />
        <Button
          text="Next"
          handleClick={() => handlePageChange('next')}
          disabled={isNextDisabled}
        />
      </div>
    </div>
  );
};

export default CardList;
