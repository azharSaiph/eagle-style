#!/usr/bin/env bash
# Downloads the Styleora photos into assets/images/
# Run from the styleora folder: bash download-images.sh
set -e
mkdir -p assets/images

curl -L -o assets/images/hero-model.jpg 'https://images.unsplash.com/photo-1756700413359-1b74664152c2?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
curl -L -o assets/images/women-dress-thumb.jpg 'https://images.unsplash.com/photo-1762154057377-cc9d3dd6900c?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
curl -L -o assets/images/men-shirt-thumb.jpg 'https://images.unsplash.com/photo-1617113930975-f9c7243ae527?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
curl -L -o assets/images/kids-dress-thumb.jpg 'https://images.pexels.com/photos/9511985/pexels-photo-9511985.jpeg'
curl -L -o assets/images/handbag-thumb.jpg 'https://images.unsplash.com/photo-1682745230951-8a5aa9a474a0?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
curl -L -o assets/images/shop-banner.jpg 'https://images.unsplash.com/photo-1769981281734-4d8cf9fe7b75?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'

echo "Done. Check assets/images/ for the six files."
