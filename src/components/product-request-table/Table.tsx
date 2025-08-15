/* eslint-disable @typescript-eslint/no-explicit-any */
import { Table } from 'antd';
import React from 'react';

import { ColumnsType } from 'antd/es/table';
import './table.css';
interface TablePageProps {
    columns: ColumnsType<any>;
    dataSource: any[];
}

const TablePage: React.FC<TablePageProps> = ({ columns, dataSource }) => {
    return (
        <div style={{ overflowX: "auto" }} >
            <Table
                className="custom-table"
                 

                columns={columns}
                dataSource={dataSource}
                pagination={false}
                size="small"
                scroll={{ x: true }} // true or 'max-content'
                bordered
                rowKey="key"
                style={{ minWidth: 900 }} // min-width important
            />
        </div>


    );
};

export default TablePage;