import React, { useState, useMemo } from 'react';
import ProductCard from '../components/ProductCard';

function CatalogPage({ animals }) {
    const [searchTerm, setSearchTerm] = useState('');

    const [filterType, setFilterType] = useState('all');

    const filteredAnimals = useMemo(() => {
        return animals
            .filter(animal => {
                if (filterType === 'all') return true;
                return animal.type === filterType;
            })
            .filter(animal => {
                return animal.title.toLowerCase().includes(searchTerm.toLowerCase());
            });
    }, [animals, searchTerm, filterType]);

    return (
        <div className="CatalogPage">
            <div className="FilterBar">
                <input
                    type="search"
                    placeholder="Search by text..."
                    className="FilterBar-search"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />

                <select
                    className="FilterBar-select"
                    value={filterType}
                    onChange={(e) => setFilterType(e.target.value)}
                >
                    <option value="all">All types</option>
                    <option value="cat">Cat</option>
                    <option value="dog">Dog</option>
                    <option value="marmot">Marmot</option>
                    <option value="hamster">Hamster</option>
                    <option value="turtle">Turtle</option>
                </select>

                <select className="FilterBar-select">
                    <option>Filter 2</option>
                </select>
                <select className="FilterBar-select">
                    <option>Filter 3</option>
                </select>

                <button className="Button FilterBar-apply">Apply</button>
            </div>

            <div className="ProductGrid">
                {filteredAnimals.length > 0 ? (
                    filteredAnimals.map(animal => (
                        <ProductCard key={animal.id} animal={animal} />
                    ))
                ) : (
                    <p>No animals found.</p>
                )}
            </div>
        </div>
    );
}

export default CatalogPage;