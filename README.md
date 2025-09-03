# Web-Development-day-96
Introduction mongooes
Mongoose is a popular ODM (Object Data Modeling) library for MongoDB and Node.js that simplifies database interactions by providing a schema-based solution to model application data. It is widely used to build scalable, structured, and efficient database-driven applications.

Built on MongoDB for seamless integration with Node.js applications.
Provides schema-based modeling to define document structure.
Includes built-in validation to ensure data consistency.
Enables easy querying and data relationships with chain query methods.

Advantages of Mongoose
Schema Definition: Mongoose allows you to define structured schema model for MongoDB collections, because of that you get a clear understanding about the structure of model data.
Data Validation: It can be used for data validation, which ensures that only valid and properly formatted data is stored in the database, which helps to manage data integrity.
Middleware Support: Mongoose has the support of middleware which helps in the execution of custom logic before or after database operations, that offers flexibility in handling data interactions.
Query Building: We don't have to write those complex queries which we were writing in MongoDB because Mongoose simplifies the process by providing a high-level API that makes it easier to interact with the database.
Modeling Relationships and Population: You can define relationships between different data models and it also supports population, due to this you can work with related data without disturbing database normalization.
Mongoose vs MongoDB Native Driver
Feature	Mongoose	MongoDB Native Driver
Abstraction Level	High (uses models and schemas)	Low (raw queries)
Data Validation	Built-in	Manual
Middleware Support	Yes	No
Learning Curve	Moderate	Steeper
Use Case	Complex Applications	Lightweight Apps or Scripts
