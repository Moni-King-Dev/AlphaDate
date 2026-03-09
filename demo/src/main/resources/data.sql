INSERT INTO users (id, name, age, gender, location, profile_picture, bio)
VALUES
    (1, 'Alice', 24, 'female', 'New York', NULL, 'Foodie, traveler, and music lover.'),
    (2, 'Bob', 26, 'male', 'New York', NULL, 'Tech enthusiast who loves movies and sports.'),
    (3, 'Charlie', 23, 'male', 'San Francisco', NULL, 'Photographer and world explorer.'),
    (4, 'Diana', 27, 'female', 'San Francisco', NULL, 'Fitness lover and movie fan.'),
    (5, 'Ethan', 29, 'male', 'Chicago', NULL, 'Gamer, traveler, and music addict.');

INSERT INTO user_profile_interests (user_profile_id, interests)
VALUES
    (1, 'music'),
    (1, 'travel'),
    (1, 'food'),
    (2, 'sports'),
    (2, 'music'),
    (2, 'movies'),
    (3, 'travel'),
    (3, 'photography'),
    (4, 'food'),
    (4, 'movies'),
    (4, 'fitness'),
    (5, 'music'),
    (5, 'gaming'),
    (5, 'travel');

