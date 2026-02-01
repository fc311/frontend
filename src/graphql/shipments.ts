import { gql } from "@apollo/client";

/* =====================================================
   Shipments Grid (pagination + sorting + filtering)
===================================================== */

export const LIST_SHIPMENTS = gql`
  query ListShipments(
    $page: Int!
    $pageSize: Int!
    $sortBy: ShipmentSortBy
    $sortOrder: SortOrder
    $filter: ShipmentFilterInput
  ) {
    shipments(
      pagination: { page: $page, pageSize: $pageSize }
      sort: { by: $sortBy, order: $sortOrder }
      filter: $filter
    ) {
      items {
        id
        shipperName
        carrierName
        pickupLocation
        deliveryLocation
        rate
        status
        createdAt
      }
      pageInfo {
        page
        pageSize
        totalCount
        totalPages
      }
    }
  }
`;

/* =====================================================
   Single Shipment (modal/dialog)
===================================================== */

export const GET_SHIPMENT = gql`
  query GetShipment($id: ID!) {
    shipment(id: $id) {
      id
      shipperName
      carrierName
      pickupLocation
      deliveryLocation
      trackingNumber
      rate
      status
      createdAt
      updatedAt
    }
  }
`;
