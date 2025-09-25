import bottom from "./assets/bottom.svg";

import Coupons from "./components/coupons";
import Cat from "./components/cat";
import Sat from "./components/sat";
import Eat from "./components/eat";
import Bheading from "./components/bheading";
import Fas from "./components/fas";
import Jat from "./components/jat";
import v from "./assets/v.svg";

function App() {
  return (
    <div className="overflow-hidden">
      {/* <div className="border-3 rounded mt-5 gap-2 border-">
        <div className="p-px pl-2.5 flex justify-between items-center">
          Brand Vouchers
          <img
            src={point}
            alt="point"
            className="w-8 h-8 rounded-full bg-white shrink-0"
          />
        </div>

        <div className="flex justify-between text-sm text-gray-600 mt-3 border-2 rounded-full bg-white w-139 align-center pl-3 p-2">
          <div>
            ₹110 <br />
            <span className="text-xs text-gray-500">Total money saved</span>
          </div>
          <div>
            10 <br />
            <span className="text-xs text-gray-500">Vouchers bought</span>
          </div>
        </div>

        <div className="flex justify-between p-3">
          <h4 className="p-2">Popular brands</h4>
          <h4>View all</h4>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-3 pl-11 gap-4">
          {brands.map((brand) => (
            <div
              key={brand.name}
              className={`text-center p-2 cursor-pointer rounded-md border transition ${
                selectedBrand === brand.name
                  ? "bg-blue-100 border-blue-600"
                  : "border-transparent"
              }`}
              onClick={() => setSelectedBrand(brand.name)}
            >
              <img src={brand.logo} alt={brand.name} className="mx-auto mb-1" />
              <h6>{brand.name}</h6>
              <h6 className="text-green-600">{brand.discount} OFF</h6>
            </div>
          ))}
        </div>

        <div className="flex justify-between p-3 mt-6">
          <h4 className="p-2">By Categories</h4>
          <h4>View More</h4>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-3 pl-11 overflow-x-auto">
          {categories.map((category) => (
            <div
              key={category.name}
              className={`border-2 rounded-2xl h-35 w-55 mt-2.5  shadow p-6 cursor-pointer  ${
                selectedCategory === category.name
                  ? "border-blue-600 bg-blue-50"
                  : "border-transparent"
              }`}
              onClick={() => setSelectedCategory(category.name)}
            >
              <h4>{category.name}</h4>
              <h4 className="text-green-600">{category.discount}</h4>
              <div className="mt-3 flex -space-x-2  overflow-hidden">
                {category.logos.map((logoSrc, idx) => (
                  <img
                    key={idx}
                    className="inline-block h-12 w-12 rounded-full ring-2 ring-white"
                    src={logoSrc}
                    alt=""
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        <img
          src={bottom}
          alt="background bottom"
          className="bottom mt-135 w-150"
        />
      </div> */}

      <div className="p-4">
        <Bheading />
      </div>

      <div className="p-4">
        <Coupons />
      </div>

      <div className="p-4">
        <Cat />
      </div>

      <div className="p-4">
        <Sat />
      </div>

      <div className="p-4">
        <Eat />
      </div>

      <div className="p-4">
        <Fas />
      </div>

      <div className="p-4">
        <Jat />
      </div>

      <div className="p-4">
        <a
          href="#"
          className="  flex gap-20 text-sm text-[#477DFF] items-center text-center mt-3 border-2 border-transparent shadow-2xs rounded-full bg-[#F3F8FF] w-99 h-[65px] px-10  "
        >
          <span>Explore all 100+ brands</span>

          <span>
            <img src={v} />
          </span>
        </a>
      </div>

      <img
        src={bottom}
        alt="background bottom"
        className="bottom mt-135 w-[1300px] "
      />
    </div>
  );
}

export default App;
