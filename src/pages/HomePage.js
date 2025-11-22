import React, { useState } from 'react';

function HomePage({ animals }) {
    const [showMore, setShowMore] = useState(false);

    const featuredAnimals = animals.slice(0, 3);

    const extraAnimals = animals.slice(3);

    return (
        <div className="HomePage">
            <section className="Hero">
                <div className="Hero-image">
                    <img src="/img/hero-placeholder.png" alt="Hero" />
                </div>
                <div className="Hero-content">
                    <h2>Heading</h2>
                    <p>The customer is very important, and the service will be followed closely. Now is the most critical time; ensuring that nothing hinders our progress, wise planning matters greatly, and the final outcome was not left to chance.</p>
                </div>
            </section>

            <section className="Tiles">
                {featuredAnimals.map(animal => (
                    <div className="Tile" key={animal.id}>
                        <div className="Tile-image">
                            <img src={animal.img} alt={animal.title} />
                        </div>
                        <h3>{animal.title}</h3>
                        <p>{animal.description.substring(0, 50)}...</p>
                    </div>
                ))}
            </section>

            <div className="Tiles-viewMore">
                <button className="Button" onClick={() => setShowMore(!showMore)}>
                    {showMore ? 'Hide extra animals' : 'View more animals'}
                </button>
            </div>

            {showMore && (
                <section className="Tiles" style={{ marginTop: '30px' }}>
                    {extraAnimals.map(animal => (
                        <div className="Tile" key={animal.id}>
                            <div className="Tile-image">
                                <img src={animal.img} alt={animal.title} />
                            </div>
                            <h3>{animal.title}</h3>
                            <p>{animal.description.substring(0, 50)}...</p>
                        </div>
                    ))}
                </section>
            )}

        </div>
    );
}

export default HomePage;