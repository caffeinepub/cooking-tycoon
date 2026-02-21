import Principal "mo:core/Principal";
import Map "mo:core/Map";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";
import List "mo:core/List";

actor {
  type Dish = {
    name : Text;
    cost : Nat;
    salePrice : Nat;
  };

  type Equipment = {
    name : Text;
    cost : Nat;
    efficiency : Nat;
  };

  type Restaurant = {
    balance : Nat;
    dishes : [Dish];
    equipment : [Equipment];
  };

  let restaurants = Map.empty<Principal, Restaurant>();

  let availableDishes : List.List<Dish> = List.fromArray([
    { name = "Burger"; cost = 5; salePrice = 15 },
    { name = "Pizza"; cost = 8; salePrice = 20 },
  ]);

  let availableEquipment : List.List<Equipment> = List.fromArray([
    { name = "Fryer"; cost = 50; efficiency = 2 },
    { name = "Oven"; cost = 100; efficiency = 3 },
  ]);

  public shared ({ caller }) func startRestaurant() : async () {
    if (restaurants.containsKey(caller)) { Runtime.trap("Restaurant already exists") };

    let newRestaurant : Restaurant = {
      balance = 100;
      dishes = availableDishes.toArray();
      equipment = [];
    };

    restaurants.add(caller, newRestaurant);
  };

  public shared ({ caller }) func prepareDish(dishName : Text) : async () {
    let restaurant = getRestaurantOrTrap(caller);

    let dish = restaurant.dishes.find(func(d) { d.name == dishName });
    switch (dish) {
      case (null) { Runtime.trap("Dish not found") };
      case (?d) {
        let updatedBalance = restaurant.balance - d.cost;
        if (updatedBalance < 0) { Runtime.trap("Insufficient balance") };

        let updatedRestaurant = { restaurant with balance = updatedBalance };
        restaurants.add(caller, updatedRestaurant);
      };
    };
  };

  public shared ({ caller }) func serveDish(dishName : Text) : async () {
    let restaurant = getRestaurantOrTrap(caller);

    let dish = restaurant.dishes.find(func(d) { d.name == dishName });
    switch (dish) {
      case (null) { Runtime.trap("Dish not found") };
      case (?d) {
        let updatedBalance = restaurant.balance + d.salePrice;
        let updatedRestaurant = { restaurant with balance = updatedBalance };
        restaurants.add(caller, updatedRestaurant);
      };
    };
  };

  public shared ({ caller }) func purchaseEquipment(equipmentName : Text) : async () {
    let restaurant = getRestaurantOrTrap(caller);

    let equipment = availableEquipment.toArray().find(func(e) { e.name == equipmentName });
    switch (equipment) {
      case (null) { Runtime.trap("Equipment not found") };
      case (?e) {
        let updatedBalance = restaurant.balance - e.cost;
        if (updatedBalance < 0) { Runtime.trap("Insufficient balance") };

        let updatedEquipment = restaurant.equipment.concat([e]);
        let updatedRestaurant = { restaurant with balance = updatedBalance; equipment = updatedEquipment };
        restaurants.add(caller, updatedRestaurant);
      };
    };
  };

  func getRestaurantOrTrap(owner : Principal) : Restaurant {
    switch (restaurants.get(owner)) {
      case (null) { Runtime.trap("Restaurant not found") };
      case (?restaurant) { restaurant };
    };
  };

  public query ({ caller }) func getBalance() : async Nat {
    let restaurant = getRestaurantOrTrap(caller);
    restaurant.balance;
  };
};
