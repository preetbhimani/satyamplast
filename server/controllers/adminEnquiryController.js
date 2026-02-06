import Enquiry from '../models/Enquiry.js';
import { getPaginationParams, buildSearchQuery, buildDateRangeQuery, formatPaginatedResponse } from '../utils/pagination.js';
import { generateEnquiryExcel } from '../utils/excel.js';

export const getEnquiries = async (req, res) => {
  try {
    const { page, limit, skip } = getPaginationParams(req.query);
    const { search, status, country, company, productId, startDate, endDate } = req.query;

    let query = {};

    // Add search
    if (search) {
      const searchQuery = buildSearchQuery(search, ['name', 'company', 'email']);
      query = { ...query, ...searchQuery };
    }

    // Add filters
    if (status) query.status = status;
    if (country) query.country = { $regex: country, $options: 'i' };
    if (company) query.company = { $regex: company, $options: 'i' };
    if (productId) query.productId = productId;

    // Add date range
    const dateQuery = buildDateRangeQuery(startDate, endDate);
    if (Object.keys(dateQuery).length > 0) {
      query = { ...query, ...dateQuery };
    }

    const enquiries = await Enquiry.find(query)
      .populate('productId', 'name category')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const totalItems = await Enquiry.countDocuments(query);

    res.json(formatPaginatedResponse(enquiries, page, limit, totalItems));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getEnquiry = async (req, res) => {
  try {
    const enquiry = await Enquiry.findById(req.params.id)
      .populate('productId', 'name category packageSize');
    
    if (!enquiry) {
      return res.status(404).json({ message: 'Enquiry not found' });
    }
    
    res.json(enquiry);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateEnquiry = async (req, res) => {
  try {
    const { status } = req.body;
    
    const enquiry = await Enquiry.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    ).populate('productId', 'name category');

    if (!enquiry) {
      return res.status(404).json({ message: 'Enquiry not found' });
    }

    res.json(enquiry);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteEnquiry = async (req, res) => {
  try {
    const enquiry = await Enquiry.findByIdAndDelete(req.params.id);
    if (!enquiry) {
      return res.status(404).json({ message: 'Enquiry not found' });
    }
    res.json({ message: 'Enquiry deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const exportExcel = async (req, res) => {
  try {
    const { search, status, country, company, productId, startDate, endDate } = req.query;

    let query = {};
    if (search) {
      const searchQuery = buildSearchQuery(search, ['name', 'company', 'email']);
      query = { ...query, ...searchQuery };
    }
    if (status) query.status = status;
    if (country) query.country = { $regex: country, $options: 'i' };
    if (company) query.company = { $regex: company, $options: 'i' };
    if (productId) query.productId = productId;

    const dateQuery = buildDateRangeQuery(startDate, endDate);
    if (Object.keys(dateQuery).length > 0) {
      query = { ...query, ...dateQuery };
    }

    const enquiries = await Enquiry.find(query)
      .populate('productId', 'name')
      .sort({ createdAt: -1 });

    const workbook = await generateEnquiryExcel(enquiries);

    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', 'attachment; filename=enquiries.xlsx');

    await workbook.xlsx.write(res);
    res.end();
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};