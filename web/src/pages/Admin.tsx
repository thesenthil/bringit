import React, { useState } from 'react';

const Admin = () => {
  const [productName, setProductName] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    
    let imageUrl = '';
    
    // 1. Upload image to Cloudinary (via backend /api/file/upload)
    if (imageFile) {
      setUploading(true);
      const formData = new FormData();
      formData.append('image', imageFile);
      
      try {
        const uploadRes = await fetch('http://localhost:8082/api/file/upload', {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}` },
          body: formData
        });
        const uploadData = await uploadRes.json();
        if (uploadData.success) {
          imageUrl = uploadData.data.url;
        } else {
          alert('Failed to upload image. Check your Cloudinary keys.');
          setUploading(false);
          return;
        }
      } catch (err) {
        alert('Error uploading image.');
        setUploading(false);
        return;
      }
    }
    
    // 2. Create Product
    fetch('http://localhost:8082/api/product/create', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        name: productName,
        price: Number(price),
        stock: Number(stock),
        image: imageUrl ? [imageUrl] : [],
        category: [],
        publish: true
      })
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          alert('Product added successfully!');
          setProductName('');
          setPrice('');
          setStock('');
          setImageFile(null);
        } else {
          alert('Failed to add product: ' + data.message);
        }
      })
      .catch(() => alert('Error adding product'))
      .finally(() => setUploading(false));
  };

  return (
    <div className="_container py-12">
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard (Cloudinary Upload enabled)</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
          <h2 className="text-xl font-bold mb-4">Add New Product</h2>
          <form onSubmit={handleAddProduct} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Product Name</label>
              <input 
                type="text" 
                value={productName} 
                onChange={e => setProductName(e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Price (₹)</label>
              <input 
                type="number" 
                value={price} 
                onChange={e => setPrice(e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Stock</label>
              <input 
                type="number" 
                value={stock} 
                onChange={e => setStock(e.target.value)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Product Image (Cloudinary Upload)</label>
              <input 
                type="file" 
                accept="image/*"
                onChange={e => setImageFile(e.target.files ? e.target.files[0] : null)}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm p-2 border"
              />
            </div>
            <button type="submit" disabled={uploading} className="bg-[#0c831f] text-white px-4 py-2 rounded-md font-bold w-full hover:bg-green-700 disabled:opacity-50">
              {uploading ? 'Uploading & Saving...' : 'Add Product'}
            </button>
          </form>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
          <h2 className="text-xl font-bold mb-4">Recent Orders</h2>
          <p className="text-gray-500 mb-4">View and manage customer orders here.</p>
          <div className="p-4 bg-gray-50 border rounded-md mb-2">
            <p className="font-semibold">Order #ORD-1002</p>
            <p className="text-sm">Status: Pending</p>
          </div>
          <div className="p-4 bg-gray-50 border rounded-md">
            <p className="font-semibold">Order #ORD-1001</p>
            <p className="text-sm">Status: Delivered</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;
