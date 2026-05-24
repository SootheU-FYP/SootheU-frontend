import { patientsApi } from '../api/patientsApi';
import { PatientModel, PatientDetailModel } from '../model/patientsModel';

export class PatientsController {
  static async getPatientsList(limit = 10, offset = 0) {
    try {
      const response = await patientsApi.getPatientsList(limit, offset);
      const patients = response.data || [];
      return {
        patients: patients.map(patient => new PatientModel(patient)),
        count: response.count || patients.length,
        limit: response.limit || limit,
        offset: response.offset || offset,
      };
    } catch (error) {
      console.error('Failed to fetch patients list:', error);
      throw error;
    }
  }

  static async getPatientDetail(patientId) {
    try {
      const response = await patientsApi.getPatientDetail(patientId);
      return new PatientDetailModel(response);
    } catch (error) {
      console.error('Failed to fetch patient detail:', error);
      throw error;
    }
  }

  static async loadMorePatients(limit = 10, offset = 0) {
    return await this.getPatientsList(limit, offset);
  }
}