export const handler = async (event) => {
  const species = event.queryStringParameters.species === "cat" ? "2" : "1";
  const apiKey = "a97jp5yp7eheusdyq1eolk38fp7g1caqvz13wn8gzmlx8e1qd3";

  const url = `https://ws.petango.com/webservices/wsadoption.asmx/AdoptableSearch?authkey=${apiKey}&speciesID=${species}&sex=A&ageGroup=All&onHold=A`;

  try {
    const response = await fetch(url);
    const text = await response.text();

    const pets = [];
    const items = text.split("<adoptableSearch>");

    items.forEach(item => {
      const name = item.split("<Name>")[1]?.split("</Name>")[0];
      const breed = item.split("<PrimaryBreed>")[1]?.split("</PrimaryBreed>")[0];
      const photo = item.split("<Photo>")[1]?.split("</Photo>")[0];

      if (name) {
        pets.push({
          name: name,
          breed: breed,
          imageUrl: photo
        });
      }
    });

    return {
      statusCode: 200,
      body: JSON.stringify(pets)
    };

  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Failed to fetch pets" })
    };
  }
};