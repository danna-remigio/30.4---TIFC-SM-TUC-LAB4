const UserController = require("./user-controller");
const User = require("./user");

describe('UserController tests', () => {
  let userController;
  let user1;
  let user2;

  beforeEach(() => {
    userController = new UserController();
    user1 = new User(1, "Santiago", "santiago@generation.org");
    user2 = new User(2, "Ana", "ana@generation.org");
  });

  // add(): usuario NO existente
  test('add() agrega un usuario que no existe', () => {
    userController.add(user1);
    expect(userController.getUsers()).toContain(user1);
  });

  // remove(): usuario NO existente
  test('remove() no elimina nada si el usuario no existe', () => {
    userController.add(user1);
    userController.remove(user2);
    expect(userController.getUsers()).toContain(user1);
  });

  // findByEmail(): 2 pruebas
  test('findByEmail() encuentra un usuario existente', () => {
    userController.add(user1);
    userController.add(user2);
    const found = userController.findByEmail("ana@generation.org");
    expect(found).toBe(user2);
  });

  test('findByEmail() devuelve undefined si no existe', () => {
    userController.add(user1);
    const found = userController.findByEmail("noexiste@generation.org");
    expect(found).toBeUndefined();
  });

  // findById(): 2 pruebas
  test('findById() encuentra un usuario por id', () => {
    userController.add(user1);
    userController.add(user2);
    const found = userController.findById(1);
    expect(found).toBe(user1);
  });

  test('findById() devuelve undefined si el id no existe', () => {
    userController.add(user1);
    const found = userController.findById(99);
    expect(found).toBeUndefined();
  });
});
