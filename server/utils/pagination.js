export const getPaginationParams = (query) => {
  const page = parseInt(query.page) || 1;
  const limit = parseInt(query.limit) || 10;
  const skip = (page - 1) * limit;
  
  return { page, limit, skip };
};

export const buildSearchQuery = (searchTerm, fields) => {
  if (!searchTerm) return {};
  
  return {
    $or: fields.map(field => ({
      [field]: { $regex: searchTerm, $options: 'i' }
    }))
  };
};

export const buildDateRangeQuery = (startDate, endDate) => {
  const query = {};
  
  if (startDate) {
    query.$gte = new Date(startDate);
  }
  
  if (endDate) {
    query.$lte = new Date(endDate);
  }
  
  return Object.keys(query).length > 0 ? { createdAt: query } : {};
};

export const formatPaginatedResponse = (items, page, limit, totalItems) => {
  return {
    items,
    page,
    limit,
    totalItems,
    totalPages: Math.ceil(totalItems / limit)
  };
};