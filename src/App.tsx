
function App() {
const makeData = (count: number) =>
  Array.from({ length: count }, (_, i) => ({
    id: i,
    title: `product-${i}`,
    price: i * 100, 
    imageUrl: `https://picsum.photos/seed/${i}/400/400`,
  }));

const ALL_DATA = makeData(10000);

 return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="mb-6 text-xl font-bold text-gray-900">
        Danh sách sản phẩm
      </h1>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        
        {ALL_DATA.map((item) => (
          <div
            key={item.id}
            className="flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm"
          >
            <div className="aspect-square w-full bg-gray-100">
              <img
                src={item.imageUrl}
                alt={item.title}
                loading="lazy" 
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-1 flex-col p-4">
              <p className="text-sm font-semibold text-gray-800">
                {item.title}
              </p>
              <p className="mt-1 text-sm font-bold text-gray-900">
                {new Intl.NumberFormat("vi-VN").format(item.price)} VNĐ
              </p>

              <div className="mt-auto pt-4">
                <button 
                  className="w-full rounded-lg bg-[#141b29] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-gray-800"
                >
                  Thêm vào giỏ hàng
                </button>
              </div>
            </div>
          </div>
        ))}

      </div>
    </div>
  );
}

export default App
