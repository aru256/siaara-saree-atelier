import React from 'react';
import { useStore } from '../../context/StoreContext';
import { Heart, MapPin, Maximize2, Tag, TrendingUp, Crown, Home, Building } from 'lucide-react';
import { PROPERTY_TYPES, POSSESSION_STATUS } from '../../data/properties';

const typeIcons = {
  villa: Home,
  apartment: Building,
  penthouse: Crown,
  land: MapPin,
  commercial: Building,
  farmhouse: Home,
  rowHouse: Home,
  studio: Maximize2
};

const statusConfig = {
  readyToMove: { label: 'Ready to Move', className: 'bg-emerald-100 text-emerald-800 border-emerald-200' },
  underConstruction: { label: 'Under Construction', className: 'bg-amber-100 text-amber-800 border-amber-200' },
  preLaunch: { label: 'Pre-Launch', className: 'bg-violet-100 text-violet-800 border-violet-200' },
  launched: { label: 'Launched', className: 'bg-blue-100 text-blue-800 border-blue-200' },
  soldOut: { label: 'Sold Out', className: 'bg-gray-100 text-gray-800 border-gray-200' },
  resale: { label: 'Resale', className: 'bg-orange-100 text-orange-800 border-orange-200' }
};

export default function PropertyCard({ property, variant = 'default', onClick, className = '' }) {
  const { 
    isInWishlist, 
    toggleWishlist, 
    formatPrice, 
    addToInquiryBasket,
    inquiryBasket,
    openPropertyPage
  } = useStore();

  const isWishlisted = isInWishlist?.(property.id) || false;
  const isInBasket = inquiryBasket?.some(item => item.propertyId === property.id) || false;
  const TypeIcon = typeIcons[property.propertyType] || Home;
  const status = statusConfig[property.status] || statusConfig.readyToMove;
  const discountPercent = property.originalPrice && property.price < property.originalPrice 
    ? Math.round(((property.originalPrice - property.price) / property.originalPrice) * 100) 
    : 0;

  const handleClick = (e) => {
    if (onClick) onClick(e);
    else openPropertyPage(property.id);
  };

  const handleWishlist = (e) => {
    e.stopPropagation();
    e.preventDefault();
    toggleWishlist(property.id);
  };

  const handleInquiryBasket = (e) => {
    e.stopPropagation();
    e.preventDefault();
    addToInquiryBasket(property);
  };