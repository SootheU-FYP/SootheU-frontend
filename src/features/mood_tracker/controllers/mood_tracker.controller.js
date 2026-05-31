import API from '../../../utils/API';

export const moodTrackerController = {
  async getChart(period) {
    const response = await API.get('/mood-trackers/chart/', {
      params: { period },
    });

    return {
      period: response.data.period,
      points: (response.data.points ?? []).map((point) => ({
        label: point.label,
        mood: point.score,
        count: point.count,
      })),
    };
  },

  async getCounts(period, groupBy = 'bucket') {
    const response = await API.get('/mood-trackers/counts/', {
      params: { period, group_by: groupBy },
    });

    return {
      period: response.data.period,
      groupBy: response.data.group_by,
      total: response.data.total ?? 0,
      items: (response.data.items ?? []).map((item) => ({
        key: item.key,
        label: item.label,
        value: item.count,
      })),
    };
  },

  async addEntry(payload) {
    const response = await API.post('/mood-trackers/add/', payload);
    return response.data;
  },

  async getNotes(emotion, period) {
    const response = await API.get('/mood-trackers/notes/', {
      params: { emotion, period },
    });

    const payload = response.data.results ?? response.data;
    const notes = Array.isArray(payload) ? payload : (payload.results ?? []);

    return {
      emotion: Array.isArray(payload) ? emotion : (payload.emotion ?? emotion),
      totalNotes: Array.isArray(payload)
        ? notes.length
        : (payload.total_notes ?? response.data.count ?? notes.length),
      notes,
    };
  },
};
