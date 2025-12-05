# BASE URL = https://clinic-backend-2-undt.onrender.com
## ENDPOINTS
| Method | Endpoint                             | Description             |
| ------ | ------------------------------------ | ----------------------- |
| GET    | /api/patients                        | Get all patients        |
| POST   | /api/patients                        | Create patient          |
| GET    | /api/patients/:id                    | Get single patient      |
| PUT    | /api/patients/:id                    | Update patient          |
| DELETE | /api/patients/:id                    | Delete patient          |
| GET    | /api/doctors                         | Get all doctors         |
| POST   | /api/doctors                         | Create doctor           |
| GET    | /api/doctors/:id                     | Get one doctor          |
| PUT    | /api/doctors/:id                     | Update doctor           |
| DELETE | /api/doctors/:id                     | Delete doctor           |
| GET    | /api/appointments                    | Get all appointments    |
| POST   | /api/appointments                    | Create appointment      |
| GET    | /api/appointments/:id                | One appointment         |
| PUT    | /api/appointments/:id                | Update                  |
| DELETE | /api/appointments/:id                | Delete                  |
| GET    | /api/appointments/doctor/:doctorId   | Appointments by doctor  |
| GET    | /api/appointments/patient/:patientId | Appointments by patient |
