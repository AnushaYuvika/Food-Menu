const menuData = [
  {
    "id": 1,
    "name": "Cheeseburger",
    "price": 5.99,
    "imgSrc": "https://storage.googleapis.com/acciojob-open-file-collections/appsmith-uploads/4f93a7b449c944a9a6ee721ff7f1dc18.png"
  },
  {
    "id": 2,
    "name": "Pizza",
    "price": 8.99,
    "imgSrc": "https://storage.googleapis.com/acciojob-open-file-collections/appsmith-uploads/5eada645602a423991a75a4075a2c457.png"
  },
  {
    "id": 3,
    "name": "Tacos",
    "price": 3.99,
    "imgSrc": "https://storage.googleapis.com/acciojob-open-file-collections/appsmith-uploads/01aa9ea6403945bda6e37f496683fbb9.png"
  },
  {
    "id": 4,
    "name": "Sushi",
    "price": 11.99,
    "imgSrc": "https://storage.googleapis.com/acciojob-open-file-collections/appsmith-uploads/fdcdc3537a064170a9c9efa3d19f40d0.png"
  },
  {
    "id": 5,
    "name": "Pasta",
    "price": 9.99,
    "imgSrc": "https://storage.googleapis.com/acciojob-open-file-collections/appsmith-uploads/bcca983438dd456d83a1c77f24a3c65c.png"
  },
  {
    "id": 6,
    "name": "Fried Chicken",
    "price": 7.99,
    "imgSrc": "https://storage.googleapis.com/acciojob-open-file-collections/appsmith-uploads/bb52d86a7c564c3bbd559164bd9c297b.png"
  },
  {
    "id": 7,
    "name": "Grilled Cheese Sandwich",
    "price": 4.99,
    "imgSrc": "https://storage.googleapis.com/acciojob-open-file-collections/appsmith-uploads/49090be23a25494795e18a26cee6efa9.png"
  },
  {
    "id": 8,
    "name": "Steak",
    "price": 15.99,
    "imgSrc": "https://storage.googleapis.com/acciojob-open-file-collections/appsmith-uploads/f8942668fdb5419e821a7aecf597dd57.png"
  },
  {
    "id": 9,
    "name": "Caesar Salad",
    "price": 6.99,
    "imgSrc": "https://storage.googleapis.com/acciojob-open-file-collections/appsmith-uploads/74a98d6a484746cd898876f345aee4cd.png"
  },
  {
    "id": 10,
    "name": "Fish and Chips",
    "price": 8.49,
    "imgSrc": "https://storage.googleapis.com/acciojob-open-file-collections/appsmith-uploads/30d3ca38f15d49efb64df2d0e2dc76bb.png"
  },
  {
    "id": 11,
    "name": "Ramen",
    "price": 9.49,
    "imgSrc": "https://storage.googleapis.com/acciojob-open-file-collections/appsmith-uploads/3156bb0caa8548b5801b5cb4fddab120.png"
  },
  {
    "id": 12,
    "name": "Burrito",
    "price": 7.49,
    "imgSrc": "https://storage.googleapis.com/acciojob-open-file-collections/appsmith-uploads/a3ed23287417486bb550aed4707eeee6.png"
  },
  {
    "id": 13,
    "name": "Pho",
    "price": 8.99,
    "imgSrc": "https://storage.googleapis.com/acciojob-open-file-collections/appsmith-uploads/326c845d2825410991944ebd02abd759.png"
  },
  {
    "id": 14,
    "name": "Pad Thai",
    "price": 9.99,
    "imgSrc": "https://storage.googleapis.com/acciojob-open-file-collections/appsmith-uploads/f9e97437cdf54fbdb28555d6a630ff45.png"
  },
  {
    "id": 15,
    "name": "Gyro",
    "price": 6.49,
    "imgSrc": "https://storage.googleapis.com/acciojob-open-file-collections/appsmith-uploads/d675c2338e8049d796fb69ce59ab1181.png"
  },
  {
    "id": 16,
    "name": "Ice Cream",
    "price": 3.99,
    "imgSrc": "https://storage.googleapis.com/acciojob-open-file-collections/appsmith-uploads/52a1b7cb46244cb4af1d0053e292d854.png"
  },
  {
    "id": 17,
    "name": "Smoothie",
    "price": 4.99,
    "imgSrc": "https://storage.googleapis.com/acciojob-open-file-collections/appsmith-uploads/9dac013549a841e890bfbc1f904c01ef.png"
  },
  {
    "id": "18",
    "name": "Apple Pie",
    "price": 4.49,
    "imgSrc": "https://storage.googleapis.com/acciojob-open-file-collections/appsmith-uploads/689e88604cf94591b8672daf03a23b96.png"
  },
  {
    "id": 19,
    "name": "Chocolate Cake",
    "price": 5.49,
    "imgSrc": "https://storage.googleapis.com/acciojob-open-file-collections/appsmith-uploads/4d09e19b663941deaf229257a7961868.png"
  },
  {
    "id": 20,
    "name": "Pancakes",
    "price": 4.99,
    "imgSrc": "https://storage.googleapis.com/acciojob-open-file-collections/appsmith-uploads/073df242b06d4fe5b5a36fbe71614421.png"
  },
  {
    "id": 21,
    "name": "Cupcake",
    "price": 2.99,
    "imgSrc": "https://storage.googleapis.com/acciojob-open-file-collections/appsmith-uploads/6b5827bcc1604084bbbe570bbae472fe.png"
  },
  {
    "id": 22,
    "name": "Crepes",
    "price": 5.99,
    "imgSrc": "https://storage.googleapis.com/acciojob-open-file-collections/appsmith-uploads/213dad5e6683475aa5cf71ba792f3c83.png"
  },
  {
    "id": 23,
    "name": "Club Sandwich",
    "price": 6.99,
    "imgSrc": "https://storage.googleapis.com/acciojob-open-file-collections/appsmith-uploads/972a04b14d95497c99317270e7d7144d.png"
  },
  {
    "id": 24,
    "name": "Falafel",
    "price": 5.49,
    "imgSrc": "https://storage.googleapis.com/acciojob-open-file-collections/appsmith-uploads/64d92e7856de46ffa23f2fa440750fcd.png"
  },
  {
    "id": 25,
    "name": "Curry",
    "price": 9.49,
    "imgSrc": "https://storage.googleapis.com/acciojob-open-file-collections/appsmith-uploads/4ad0119c66ec4c3f86ed3558cf611e95.png"
  }
]