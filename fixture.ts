import { test as base, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';

type FixtureTypes = {
  testOwner: {
    id: number;
    firstName: string;
    lastName: string;
    address: string;
    city: string;
    telephone: string;
    pets: {
      id: number;
      ownerId: number;
      name: string;
      birthDate: string;
      type: {
        id: number;
        name: string;
      };
      visits: {
        id: number;
        date: string;
        description: string;
        petId: number;
      }[];
    }[];
  };
};
export const test = base.extend<FixtureTypes>({
  testOwner: async ({ request }, use) => {
    const createOwnerResponse = await request.post('https://petclinic-api.bondaracademy.com/petclinic/api/owners', {
      data: {
        address: 'yu',
        city: 'New-York',
        firstName: faker.person.firstName(),
        lastName: faker.person.lastName(),
        telephone: faker.string.numeric(8),
      },
    });
    expect(createOwnerResponse.status(), await createOwnerResponse.text()).toEqual(201);
    const createdOwnerResponseJSON = await createOwnerResponse.json();
    const ownerId = createdOwnerResponseJSON.id;
    const getPetTypesResponse = await request.get('https://petclinic-api.bondaracademy.com/petclinic/api/pettypes');
    expect(getPetTypesResponse.status()).toBe(200);
    const petTypesJSON = await getPetTypesResponse.json();
    const typeCat = petTypesJSON.find((s: { name: string }) => s.name === 'cat');
    const createPetResponse = await request.post(`https://petclinic-api.bondaracademy.com/petclinic/api/owners/${ownerId}/pets`, {
        data: {
          birthDate: '2011-11-29',
          name: 'Loom',
          owner: createdOwnerResponseJSON,
          pettype: typeCat.name,
          type: typeCat,
        },
      });
    expect(createPetResponse.status()).toEqual(201);
    const createdPetResponseJSON = await createPetResponse.json();
    const petId = createdPetResponseJSON.id;
    const createPetsVisitResponse = await request.post(
      `https://petclinic-api.bondaracademy.com/petclinic/api/owners/${ownerId}/pets/${petId}/visits`,
      {
        data: { date: '2026-11-29', description: 'pain' },
      },
    );
    expect(createPetsVisitResponse.status()).toEqual(201);
    const getAllOwnerInfoResponse = await request.get(`https://petclinic-api.bondaracademy.com/petclinic/api/owners/${ownerId}`);
    expect(getAllOwnerInfoResponse.status()).toBe(200);
    const ownerInfoJSON = await getAllOwnerInfoResponse.json();

    await use(ownerInfoJSON);

    const deleteOwnerResponse = await request.delete(`https://petclinic-api.bondaracademy.com/petclinic/api/owners/${ownerId}`);
    expect(deleteOwnerResponse.status()).toEqual(204);
  },
});
