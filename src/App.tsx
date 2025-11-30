import img from "./assets/image/image-omelette.jpeg";

import "./App.css";

function App() {
  return (
    <>
      <div className="contianer bg-[#f3e6d8ff] min-[1440px]:flex  min-[1440px]: justify-center min-[1440px]:items-center">
        <div className="main flex flex-col  justify-center content-center bg-[#ffffffff] min-[1440px]:w-140 min-[1440px]:p-9 min-[1440px]:m-20 min-[1440px]:rounded-xl">
          <img src={img} alt="menu" className="image min-[376px]:w-375 justify-center content-center min-[1440px]: rounded-xl" />
          <div className="pr-6 pl-6 pt-8 pb-10">
            <div className="title font-young text-4xl font-bold pb-4">
              Simple Omelette Recipe
            </div>
            <div className="content font-light text-sm leading-6">
              An easy and quick dish, perfect for any meal. This classic
              omelette combines beaten eggs cooked to perfec tion, potionally
              filled with your cohie of chees, vergetables, or meats.
            </div>
            <div className="pt-6 pl-6  pb-4 text-[#7b284fff] font-bold">
              Preparation time
            </div>
            <ul className="tab list-disc pl-11 pb-10 pr-25 text-[#854632ff] font-normal">
              <li>
                <span className="font-bold text-sm">Total:</span> Apparoximately
                10 minutes
              </li>
              <li>
                <span className="font-bold text-sm">Preparation:</span> 5
                minutes
              </li>
              <li>
                <span className="font-bold text-sm">Cooking:</span> 5 minutes
              </li>
            </ul>
            <div className="font-young text-3xl font-bold text-[#854632ff] pb-4">
              Ingredients
            </div>
            <ul className="list-disc pl-6 pr-5 mb-6 font-normal">
              <li>2-3 large eggs</li>
              <li>salt, to taste</li>
              <li>Pepper, to taste</li>
              <li>1 tablespoon of butter or oil</li>
              <li>
                Optional fillings: cheese, diced vegetables, cooked meats, herbs
              </li>
            </ul>
            <hr className="" />
            <div className="font-young text-3xl font-bold text-[#854632ff] pb-4 pt-4">
              Instructions
            </div>
            <ol className="list-decimal pr-4 pl-4 mb-7 font-normal">
              <li>
                <span className="font-bold">Beat the eggs:</span> In a bowl,
                beat the eggs with a pinch of salt and pepper until they are
                well mixed. You can add a tablespoon of water or milk for a
                fluffier texture.
              </li>
              <li>
                <span className="font-bold">Heat the pan:</span> Place a
                non-stick frying pan over medium heat and add butter or oil.
              </li>
              <li>
                <span className="font-bold">Cook the omelette:</span> Once the
                butter is melted and bubbling, pour in the eggs. Tilt the pan to
                ensure the eggs evenly coat the surface.
              </li>
              <li>
                <span className="font-bold">Add fillings (optional):</span> When
                the eggs begin to set at the edges but are still slightly runny
                in the middle, sprinkle your chosen fillings over one half of
                the omelette.
              </li>
              <li>
                <span className="font-bold">Fold and serve:</span> As the
                omelette continues to cook, carefully lift one edge and fold it
                over the fillings. Let it cook for another minute, then slide it
                onto a plate.
              </li>
              <li>
                <span className="font-bold">Enjoy:</span> Serve hot, with
                additional salt and pepper if needed.
              </li>
            </ol>
            <hr className="" />
            <div className="font-young text-3xl font-bold text-[#854632ff] pb-4 pt-4">
              Nutrition
            </div>
            <div className="mb-5">
              The table below shows nutritional values per serving without the
              additional fillings.
            </div>
            <div className="flex flex-col  gap-4 ">
              <div className="flex flex-row  border-b ">
                <div className="flex flex-row gap-1 w-100 pl-4 pr-33 pb-3 ">
                <div className="content-end w-50">Calories</div>
                <div className="font-bold text-[#854632ff] content-start w-50">277kcal</div>
                </div>
              </div>
            </div>
            <div className="flex flex-col  gap-4 ">
              <div className="flex flex-row  border-b ">
                <div className="flex flex-row gap-1 w-100 pl-4 pr-33 pb-3 ">
                <div className="content-end w-50">Carbs</div>
                <div className="font-bold text-[#854632ff] content-start w-50">0g</div>
                </div>
              </div>
            </div>
            <div className="flex flex-col  gap-4 ">
              <div className="flex flex-row  border-b ">
                <div className="flex flex-row gap-1 w-100 pl-4 pr-33 pb-3 ">
                <div className="content-end w-50">protein</div>
                <div className="font-bold text-[#854632ff] content-start w-50">20g</div>
                </div>
              </div>
            </div>
            <div className="flex flex-col  gap-4 ">
              <div className="flex flex-row   ">
                <div className="flex flex-row gap-1 w-100 pl-4 pr-33 pb-3 ">
                <div className="content-end w-50">Fat</div>
                <div className="font-bold text-[#854632ff] content-start w-50">22g</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
