const categories = [
  {
    id: "C1",
    categoryName: "Platters",
    superCategory: {
      superCategoryName: "South Indian",
      id: "SC1"
    }
  },
  {
    id: "C2",
    categoryName: "Breads",
    superCategory: {
      superCategoryName: "North Indian",
      id: "SC2"
    }
  },
  {
    id: "C3",
    categoryName: "Main Course",
    superCategory: {
      superCategoryName: "North Indian",
      id: "SC2"
    }
  },
  {
    id: "C4",
    categoryName: "Dosas",
    superCategory: {
      superCategoryName: "South Indian",
      id: "SC1"
    }
  }
];


const menu = [
  {
    id: "item1",
    itemName: "Butter Roti",
    rate: 20,
    taxes: [
      {
        name: "Service Charge",
        rate: 10,
        isInPercent: true
      },
      {
        name: "GST",
        rate: 18,
        isInPercent: true
      }
    ],
    category: {
      categoryId: "C2"
    }
  },
  {
    id: "item2",
    itemName: "Paneer Butter Masala",
    rate: 120,
    taxes: [
      {
        name: "Service Charge",
        rate: 10,
        isInPercent: true
      },
      {
        name: "GST",
        rate: 18,
        isInPercent: true
      },
      {
        name: "Service Tax",
        rate: 10,
        isInPercent: true
      }
    ],
    category: {
      categoryId: "C3"
    }
  },
  {
    id: "item3",
    itemName: "Masala Dosai",
    rate: 50,
    taxes: [
      {
        name: "Service Charge",
        rate: 10,
        isInPercent: false
      },
      {
        name: "GST",
        rate: 5,
        isInPercent: true
      }
    ],
    category: {
      categoryId: "C4"
    }
  },
  {
    id: "item4",
    itemName: "Dosai Platter",
    rate: 150,
    taxes: [
      {
        name: "Service Charge",
        rate: 10,
        isInPercent: true
      },
      {
        name: "GST",
        rate: 10,
        isInPercent: true
      }
    ],
    category: {
      categoryId: "C1"
    }
  }
];

function calculateBill(bill) {
  let totalAmount = 0;
  let billItemsOutput = [];

  for (let billItem of bill.billItems) {
    const menuItem = menu.find(m => m.id === billItem.id);
    let rate = menuItem.rate;

    // Apply discount
    if (billItem.discount.isInPercent) {
      rate -= (rate * billItem.discount.rate / 100);
    } else {
      rate -= billItem.discount.rate;
    }

    // Apply taxes
    let taxedRate = rate;
    for (let tax of menuItem.taxes) {
      if (tax.isInPercent) {
        taxedRate += (rate * tax.rate / 100);
      } else {
        taxedRate += tax.rate;
      }
    }

    taxedRate = parseFloat(taxedRate.toFixed(2));
    const itemTotal = parseFloat((taxedRate * billItem.quantity).toFixed(2));

    totalAmount += itemTotal;

    billItemsOutput.push(`${menuItem.itemName}@${menuItem.rate} x ${billItem.quantity} = ${itemTotal.toFixed(2)}`);
  }

  totalAmount = parseFloat(totalAmount.toFixed(2));
  return [totalAmount, billItemsOutput];
}


bill= {
 "id":"B1",
 "billNumber":10,
 "openTime":"12/01/2021, 10:43:39",
 "customerName":"CodeQuotient",
 "billItems":[
   {
    "id":"item2",
    "quantity":3,
    "discount":{
      "rate":10,
      "isInPercent":false
    }
   },
   {
    "id":"item1",
    "quantity":15,
    "discount":{
      "rate":10,
      "isInPercent":true
    }
   },
   {
    "id":"item4",
    "quantity":2,
    "discount":{
      "rate":20,
      "isInPercent":false
    }
   },
   {
    "id":"item3",
    "quantity":5,
    "discount":{
      "rate":5,
      "isInPercent":true
    }
   }
 ]
}

const [total, itemDetails] = calculateBill(bill);
console.log("Total Amount:", total);
console.log("Items Breakdown:");
itemDetails.forEach(line => console.log(line));
