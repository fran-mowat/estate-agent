import React from "react";
import { Link } from 'react-router-dom';

//contains details of each property

const PropertyDetails = ({property}) => {
    return(
        <div className="property-details">
            <Link to={`/property/${property.id}`}>{<img src={`${process.env.PUBLIC_URL}/${property.picture}`} alt={property.location} />}</Link>
            <div className="property-text">
                <h3><Link to={`/property/${property.id}`}>{property.title}</Link></h3>
                <div className="property-icon-container">
                    <img className="icon" src={`${process.env.PUBLIC_URL}/images/icons/pin.svg`} alt="pin icon"></img>
                    <span>{property.location}</span>
                </div>
                <p>Type: {property.type}</p>
                <div className="bed-price-details">
                    <div className="property-icon-container">
                        <img className="icon" src={`${process.env.PUBLIC_URL}/images/icons/pound.svg`} alt="pound icon"></img>
                        <span>£{property.price}</span>
                    </div>
                    <div className="property-icon-container">
                        <img className="icon" src={`${process.env.PUBLIC_URL}/images/icons/bed.svg`}alt="bed icon"></img>
                        <span>{property.bedrooms}</span>
                    </div>
                </div>
                <p>Tenure: {property.tenure}</p>
                <p>Added: {property.added.day} {property.added.month} {property.added.year}</p>
            </div>
        </div>
    ); 
};

export default PropertyDetails;